const MangaCard = () => {
    return (
        <div class="manga-card">
            <img src="https://via.placeholder.com/280x320/3498db/ffffff?text=One+Piece" alt="One Piece" class="manga-cover" />
                <div class="manga-info">
                    <div class="manga-title">One Piece</div>
                    <div class="manga-details">
                        <div class="detail-item">
                            <span class="detail-label">Год выпуска:</span>
                            <span class="detail-value">1997</span>
                        </div>
                        <div class="detail-item">
                            <span class="detail-label">Глав:</span>
                            <span class="detail-value">1050+</span>
                        </div>
                        <div class="detail-item">
                            <span class="detail-label">Статус:</span>
                            <span class="detail-value status-ongoing">Ongoing</span>
                        </div>
                    </div>
                </div>
        </div>
    )
}