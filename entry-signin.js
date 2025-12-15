(async () => {
  try {
    const res = await fetch('https://playentry.org/api/user', {
      credentials: 'include'
    });

    const contentType = res.headers.get('content-type') || '';

    // 🔴 JSON이 아니면 (로그인 안 됐거나 실패)
    if (!contentType.includes('application/json')) {
      throw new Error('엔트리에 로그인되지 않았습니다');
    }

    const user = await res.json();

    if (!user || !user.id) {
      throw new Error('사용자 정보 없음');
    }

    window.opener?.postMessage({
      type: 'ENTRY_LOGIN_SUCCESS',
      user: {
        id: user.id,
        nickname: user.nickname,
        profileImage: user.profileImage
      }
    }, '*');

    setTimeout(() => window.close(), 300);

  } catch (e) {
    window.opener?.postMessage({
      type: 'ENTRY_LOGIN_ERROR',
      error: e.message
    }, '*');

    setTimeout(() => window.close(), 1500);
  }
})();
