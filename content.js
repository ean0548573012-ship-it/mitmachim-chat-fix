function hideBrokenChats() {
    document.querySelectorAll('[component="chat/recent/room"]').forEach(r => {
        let t = r.querySelector('.teaser-content');
        if (!t || t.textContent.trim() === '') r.style.display = 'none';
    });
}
new MutationObserver(hideBrokenChats).observe(document.body, { childList: true, subtree: true });
hideBrokenChats();
