// 부드러운 스크롤 이동
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');
        const target = targetId && document.querySelector(targetId);
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// BtFileSync 최신 릴리즈 버전/다운로드 링크 동기화 (API 실패 시 기본 latest 링크 유지)
(async function loadLatestBtFileSyncRelease() {
    try {
        const res = await fetch('https://api.github.com/repos/unrimit7/BtFileSync/releases/latest', {
            headers: { 'Accept': 'application/vnd.github+json' }
        });
        if (!res.ok) return;
        const data = await res.json();

        const badge = document.getElementById('bt-version-badge');
        if (badge && data.tag_name) {
            badge.textContent = `Latest ${data.tag_name}`;
        }

        if (Array.isArray(data.assets)) {
            const winAsset = data.assets.find(a => a.name && a.name.endsWith('.exe'));
            const andAsset = data.assets.find(a => a.name && a.name.endsWith('.apk'));
            const winLink = document.getElementById('bt-win-dl');
            const andLink = document.getElementById('bt-and-dl');
            if (winLink && winAsset && winAsset.browser_download_url) {
                winLink.href = winAsset.browser_download_url;
            }
            if (andLink && andAsset && andAsset.browser_download_url) {
                andLink.href = andAsset.browser_download_url;
            }
        }
    } catch (_) {
        // 기본 /releases/latest/download/... URL 폴백 사용
    }
})();
