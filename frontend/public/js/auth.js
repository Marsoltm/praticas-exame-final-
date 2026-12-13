(() => {
  const alertBox = document.getElementById('alert');
  const loginForm = document.getElementById('loginForm');
  const signupForm = document.getElementById('signupForm');

  const senhaInput = document.getElementById('senha');
  const toggleSenhaBtn = document.getElementById('toggleSenha');
  const eyeOpen = document.getElementById('eyeOpen');
  const eyeClosed = document.getElementById('eyeClosed');

  const recoveryDialog = document.getElementById('recoveryDialog');
  const openRecoveryBtn = document.getElementById('openRecoveryModal');
  const closeRecoveryBtn = document.getElementById('closeRecoveryModal');
  const recoveryForm = document.getElementById('recoveryForm');
  const recoveryAlert = document.getElementById('recoveryAlert');
  const recoveryInput = document.getElementById('recoveryIdentificador');
  const recoverySubmit = document.getElementById('recoverySubmit');

  const token = () => localStorage.getItem('pulse_token');
  const destinations = {
    paciente: '/portal/paciente',
    medico: '/portal/medico',
    administrador: '/portal/administracao'
  };

  function styleAlert(el, variant = 'error') {
    if (!el) return;
    if (variant === 'success') {
      el.style.background = '#e7f6f1';
      el.style.color = '#16866d';
    } else if (variant === 'info') {
      el.style.background = '#edf6ff';
      el.style.color = '#345b82';
    } else {
      el.style.background = '#fff0f0';
      el.style.color = '#a83d45';
    }
  }

  function show(message, variant = 'error') {
    if (!alertBox) return;
    styleAlert(alertBox, variant);
    alertBox.textContent = message;
    alertBox.classList.add('show');
  }

  function clear() {
    if (!alertBox) return;
    alertBox.textContent = '';
    alertBox.classList.remove('show');
    styleAlert(alertBox, 'error');
  }

  function clearSession() {
    localStorage.removeItem('pulse_token');
    localStorage.removeItem('pulse_usuario');
  }

  function formatNetworkError(error) {
    if (error?.message === 'Failed to fetch') {
      return 'Não foi possível conectar ao servidor. Tente novamente em instantes.';
    }
    return error?.message || 'Não foi possível concluir a solicitação.';
  }

  async function jsonRequest(path, data) {
    const response = await fetch(path, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok) {
      throw new Error(result.mensagem || 'Não foi possível concluir a solicitação.');
    }
    return result;
  }

  // Botão "olhinho" para mostrar/ocultar senha
  if (senhaInput && toggleSenhaBtn) {
    toggleSenhaBtn.addEventListener('click', () => {
      const mostrar = senhaInput.type === 'password';
      senhaInput.type = mostrar ? 'text' : 'password';
      toggleSenhaBtn.setAttribute('aria-pressed', String(mostrar));
      toggleSenhaBtn.setAttribute('aria-label', mostrar ? 'Ocultar senha' : 'Mostrar senha');
      if (eyeOpen) eyeOpen.hidden = mostrar;
      if (eyeClosed) eyeClosed.hidden = !mostrar;
    });
  }

  // Modal "Esqueceu a senha? Recuperar senha" + Redefinição de senha
  const resetPasswordForm = document.getElementById('resetPasswordForm');
  const resetTokenInput = document.getElementById('resetTokenInput');
  const novaSenhaInput = document.getElementById('novaSenhaInput');
  const resetSubmit = document.getElementById('resetSubmit');
  const backToRecoveryStep1Btn = document.getElementById('backToRecoveryStep1');
  const recoverySubtitle = document.getElementById('recoverySubtitle');

  function setRecoveryMessage(message, variant = 'info') {
    if (!recoveryAlert) return;
    styleAlert(recoveryAlert, variant);
    recoveryAlert.textContent = message;
    recoveryAlert.classList.add('show');
  }

  function clearRecoveryMessage() {
    if (!recoveryAlert) return;
    recoveryAlert.textContent = '';
    recoveryAlert.classList.remove('show');
    styleAlert(recoveryAlert, 'info');
  }

  function showRecoveryStep(step) {
    const isStep2 = step === 2;
    if (recoveryForm) recoveryForm.hidden = isStep2;
    if (resetPasswordForm) resetPasswordForm.hidden = !isStep2;
    if (recoverySubtitle) {
      recoverySubtitle.textContent = isStep2
        ? 'Informe o código recebido e defina sua nova senha.'
        : 'Informe o e-mail ou usuário cadastrado para gerar o código de recuperação.';
    }
  }

  if (recoveryDialog && openRecoveryBtn) {
    openRecoveryBtn.addEventListener('click', () => {
      clear();
      clearRecoveryMessage();
      recoveryForm?.reset();
      resetPasswordForm?.reset();
      showRecoveryStep(1);
      if (typeof recoveryDialog.showModal === 'function') {
        recoveryDialog.showModal();
      } else {
        recoveryDialog.setAttribute('open', '');
      }
      recoveryInput?.focus();
    });
  }

  if (recoveryDialog && closeRecoveryBtn) {
    closeRecoveryBtn.addEventListener('click', () => recoveryDialog.close());
  }

  recoveryDialog?.addEventListener('click', event => {
    if (event.target === recoveryDialog) {
      recoveryDialog.close();
    }
  });

  backToRecoveryStep1Btn?.addEventListener('click', () => {
    clearRecoveryMessage();
    showRecoveryStep(1);
    recoveryInput?.focus();
  });

  if (recoveryDialog && recoveryForm) {
    recoveryForm.addEventListener('submit', async event => {
      event.preventDefault();
      clearRecoveryMessage();

      const identificador = String(recoveryInput?.value || '').trim();
      if (!identificador) {
        setRecoveryMessage('Informe seu e-mail ou usuário cadastrado.', 'error');
        return;
      }

      if (recoverySubmit) recoverySubmit.disabled = true;
      try {
        const result = await jsonRequest('/api/recuperar-senha', { identificador });
        showRecoveryStep(2);

        if (result.tokenRecuperacao && resetTokenInput) {
          resetTokenInput.value = result.tokenRecuperacao;
        }

        setRecoveryMessage(
          result.tokenRecuperacao
            ? `${result.mensagem} Código preenchido para teste (válido por 20 min).`
            : (result.mensagem || 'Se houver uma conta ativa associada, as instruções foram processadas.'),
          'info'
        );
        novaSenhaInput?.focus();
      } catch (error) {
        setRecoveryMessage(formatNetworkError(error), 'error');
      } finally {
        if (recoverySubmit) recoverySubmit.disabled = false;
      }
    });
  }

  if (recoveryDialog && resetPasswordForm) {
    resetPasswordForm.addEventListener('submit', async event => {
      event.preventDefault();
      clearRecoveryMessage();

      const tokenVal = String(resetTokenInput?.value || '').trim();
      const novaSenha = String(novaSenhaInput?.value || '');

      if (!tokenVal) {
        setRecoveryMessage('Informe o código de recuperação.', 'error');
        return;
      }
      if (novaSenha.length < 10) {
        setRecoveryMessage('A nova senha deve ter no mínimo 10 caracteres.', 'error');
        return;
      }

      if (resetSubmit) resetSubmit.disabled = true;
      try {
        const result = await jsonRequest('/api/redefinir-senha', {
          token: tokenVal,
          novaSenha
        });
        setRecoveryMessage(
          result.mensagem || 'Senha redefinida com sucesso!',
          'success'
        );
        resetPasswordForm.reset();
        setTimeout(() => {
          recoveryDialog.close();
          showRecoveryStep(1);
        }, 1400);
      } catch (error) {
        setRecoveryMessage(formatNetworkError(error), 'error');
      } finally {
        if (resetSubmit) resetSubmit.disabled = false;
      }
    });
  }

  // Login
  if (loginForm) {
    if (token()) {
      fetch('/api/me', { headers: { Authorization: `Bearer ${token()}` } })
        .then(response => (response.ok ? response.json() : Promise.reject()))
        .then(user => {
          localStorage.setItem('pulse_usuario', JSON.stringify(user));
          location.replace(destinations[user.tipo] || '/');
        })
        .catch(() => clearSession());
    }

    loginForm.addEventListener('submit', async event => {
      event.preventDefault();
      clear();
      const button = document.getElementById('submit');
      if (button) {
        button.disabled = true;
        button.textContent = 'Validando…';
      }
      try {
        const result = await jsonRequest('/api/login', {
          usuario: document.getElementById('usuario').value.trim(),
          senha: document.getElementById('senha').value
        });
        localStorage.setItem('pulse_token', result.token);
        if (result.usuario) {
          localStorage.setItem('pulse_usuario', JSON.stringify(result.usuario));
        }
        location.replace(destinations[result.usuario?.tipo] || '/');
      } catch (error) {
        show(formatNetworkError(error), 'error');
      } finally {
        if (button) {
          button.disabled = false;
          button.textContent = 'Entrar com segurança';
        }
      }
    });
  }

  // Cadastro de paciente
  if (signupForm) {
    signupForm.addEventListener('submit', async event => {
      event.preventDefault();
      clear();
      const button = document.getElementById('submit');
      if (button) {
        button.disabled = true;
        button.textContent = 'Criando conta…';
      }
      try {
        const result = await jsonRequest('/api/usuarios', {
          nome: document.getElementById('nome').value.trim(),
          usuario: document.getElementById('usuario').value.trim(),
          email: document.getElementById('email').value.trim(),
          senha: document.getElementById('senha').value
        });
        show(result.mensagem || 'Conta criada. Redirecionando para o login…', 'success');
        signupForm.reset();
        setTimeout(() => location.replace('/login'), 1300);
      } catch (error) {
        show(formatNetworkError(error), 'error');
      } finally {
        if (button) {
          button.disabled = false;
          button.textContent = 'Criar conta de paciente';
        }
      }
    });
  }
})();