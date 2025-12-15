(async () => {
  try {
    const res = await fetch('https://playentry.org/api/user', {
      credentials: 'include'
    });

    const user = await res.json();

    if (!user || !user.id) {
      throw new Error('로그인 정보 없음');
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
