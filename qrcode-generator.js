javascript:(function() {
    'use strict';

    // 既存のオーバーレイがあれば削除
    const existing = document.getElementById('safe-qr-overlay');
    if (existing) existing.remove();

    // ライブラリ読み込み（確認済み動作パス）
    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/gh/datalog/qrcode-svg@master/qrcode.min.js';

    script.onload = function() {
        // ライブラリがロードされたか簡易チェック（デバッグ用にconsole.log可能）
        // console.log('QRCode library loaded:', typeof QRCode);

        const defaultContent = location.href;
        const input = prompt('QRコードにしたいURLやテキストを入力してください', defaultContent);

        if (input === null) return;

        const content = (input || defaultContent).trim();

        const overlay = document.createElement('div');
        overlay.id = 'safe-qr-overlay';
        Object.assign(overlay.style, {
            position: 'fixed',
            inset: '0',
            background: 'rgba(0,0,0,0.65)',
            backdropFilter: 'blur(6px)',
            zIndex: '2147483646',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer'
        });

        overlay.addEventListener('click', e => { if (e.target === overlay) overlay.remove(); });

        const container = document.createElement('div');
        Object.assign(container.style, {
            background: '#ffffff',
            padding: '28px',
            borderRadius: '16px',
            boxShadow: '0 12px 48px rgba(0,0,0,0.5)',
            maxWidth: '92vw',
            maxHeight: '92vh',
            overflow: 'auto',
            pointerEvents: 'auto',
            textAlign: 'center'
        });

        try {
            // 正しい呼び出し方: QRCode(content) でSVG要素を返す
            const svgNode = QRCode(content);  // シンプル呼び出し

            // またはオプション指定する場合
            // const svgNode = QRCode({ msg: content, dim: 280, pad: 4, ecl: "H" });

            container.appendChild(svgNode);

            // コンテンツ表示
            const display = document.createElement('div');
            display.textContent = content;
            Object.assign(display.style, {
                marginTop: '20px',
                fontSize: '14px',
                wordBreak: 'break-all',
                color: '#222',
                padding: '10px',
                backgroundColor: '#f9f9f9',
                borderRadius: '8px',
                userSelect: 'text'
            });
            container.appendChild(display);
        } catch (err) {
            container.innerHTML = '<div style="color:#d32f2f; padding:24px; font-size:15px;">エラー：コンテンツが長すぎるか無効です<br><br><small style="color:#555;">' + String(err).substring(0,120) + '</small></div>';
        }

        overlay.appendChild(container);
        document.body.appendChild(overlay);
    };

    script.onerror = function() {
        alert('QRコードライブラリの読み込みに失敗しました。\nネットワークやブラウザ拡張機能を確認してください。');
    };

    document.head.appendChild(script);
})();
