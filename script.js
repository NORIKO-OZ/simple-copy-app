document.addEventListener('DOMContentLoaded', function() {
    const copyButton = document.getElementById('copyButton');
    const statusMessage = document.getElementById('statusMessage');

    // データをJavaScriptオブジェクトとして定義
    const sampleData = [
        { 名前: '佐藤 太郎', 年齢: 30, メール: 'taro@example.com' },
        { 名前: '山田 花子', 年齢: 25, メール: 'hanako@example.com' },
        { 名前: '鈴木 一郎', 年齢: 28, メール: 'ichiro@example.com' }
    ];

    // オブジェクトをCSV形式の文字列に変換する関数
    function convertToCSV(data) {
        if (!data.length) return '';
        
        // ヘッダー行を作成
        const headers = Object.keys(data[0]);
        let csv = headers.join(',') + '\n';
        
        // データ行を作成
        data.forEach(row => {
            const values = headers.map(header => {
                // カンマや改行が含まれる値をエスケープ
                const value = row[header] || '';
                return `"${value.toString().replace(/"/g, '""')}"`;
            });
            csv += values.join(',') + '\n';
        });
        
        return csv;
    }

    copyButton.addEventListener('click', async () => {
        try {
            // データをCSV形式に変換
            const csvData = convertToCSV(sampleData);
            
            // クリップボードにコピー
            await navigator.clipboard.writeText(csvData);
            
            // 成功メッセージを表示
            statusMessage.textContent = 'データをクリップボードにコピーしました！';
            statusMessage.style.color = '#4CAF50';
            
            // 3秒後にメッセージを消す
            setTimeout(() => {
                statusMessage.textContent = '';
            }, 3000);
            
        } catch (err) {
            console.error('コピーに失敗しました:', err);
            statusMessage.textContent = 'コピーに失敗しました。もう一度お試しください。';
            statusMessage.style.color = '#f44336';
        }
    });
});
