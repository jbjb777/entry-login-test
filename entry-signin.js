(async () => {
try {
const res = await fetch('https://playentry.org/graphql', {
method: 'POST',
credentials: 'include',
headers: { 'Content-Type': 'application/json' },
body: JSON.stringify({
query: `query { user { id nickname profileImage } }`
})
});


const json = await res.json();
const user = json?.data?.user;


if (!user) throw new Error('로그인 정보 없음');


// 부모 창으로 전송
window.opener?.postMessage({
type: 'ENTRY_LOGIN_SUCCESS',
user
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
