(function () {
  'use strict';

  var EMAIL = 'sskim@gachon.ac.kr';
  var SUBJECT = '[강의 문의] 건설·토목 기업 AI 활용·적용·실습 강의 문의';
  var BODY = [
    '안녕하세요, 김석수 교수님.',
    '강의 문의를 위해 연락드립니다.',
    '',
    '1. 회사명: ',
    '2. 문의자 성함 및 직책: ',
    '3. 희망 대상 및 예상 인원 (예: CEO·임원진 / 특정 부서): ',
    '4. 희망 일정 및 관심 주제 (AI 활용 / 부서별 적용 / 실습 중 선택): ',
    '',
    '추가 요청 사항:'
  ].join('\r\n');

  var mailtoHref =
    'mailto:' +
    EMAIL +
    '?subject=' +
    encodeURIComponent(SUBJECT) +
    '&body=' +
    encodeURIComponent(BODY);

  var mailtoLinks = document.querySelectorAll('[data-mailto-trigger]');
  mailtoLinks.forEach(function (link) {
    link.setAttribute('href', mailtoHref);
  });

  // One-click email copy with clipboard + fallback support
  var copyBtn = document.getElementById('copy-email-btn');
  var copyStatus = document.getElementById('copy-status');
  var statusTimer = null;

  function showStatus(message) {
    if (!copyStatus) return;
    copyStatus.textContent = message;
    if (statusTimer) clearTimeout(statusTimer);
    statusTimer = setTimeout(function () {
      copyStatus.textContent = '';
    }, 4000);
  }

  function fallbackCopy(text) {
    var textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    var ok = false;
    try {
      ok = document.execCommand('copy');
    } catch (e) {
      ok = false;
    }
    document.body.removeChild(textarea);
    return ok;
  }

  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      var targetEmail = copyBtn.getAttribute('data-email') || EMAIL;

      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard
          .writeText(targetEmail)
          .then(function () {
            showStatus('이메일 주소(' + targetEmail + ')가 클립보드에 복사되었습니다.');
          })
          .catch(function () {
            if (fallbackCopy(targetEmail)) {
              showStatus('이메일 주소(' + targetEmail + ')가 클립보드에 복사되었습니다.');
            } else {
              showStatus('자동 복사에 실패했습니다. 이메일 주소(' + targetEmail + ')를 직접 선택해 복사해 주세요.');
            }
          });
      } else {
        if (fallbackCopy(targetEmail)) {
          showStatus('이메일 주소(' + targetEmail + ')가 클립보드에 복사되었습니다.');
        } else {
          showStatus('자동 복사에 실패했습니다. 이메일 주소(' + targetEmail + ')를 직접 선택해 복사해 주세요.');
        }
      }
    });
  }

  // Mobile navigation toggle
  var navToggle = document.querySelector('.nav-toggle');
  var primaryNav = document.getElementById('primary-nav');

  if (navToggle && primaryNav) {
    navToggle.addEventListener('click', function () {
      var isOpen = primaryNav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
      navToggle.setAttribute('aria-label', isOpen ? '메뉴 닫기' : '메뉴 열기');
    });

    primaryNav.querySelectorAll('a').forEach(function (anchor) {
      anchor.addEventListener('click', function () {
        primaryNav.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.setAttribute('aria-label', '메뉴 열기');
      });
    });
  }
})();
