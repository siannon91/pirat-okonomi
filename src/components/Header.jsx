function Header({ nickname, rank, level }) {
    return (
        <header>
            <img
                className="avatar"
                src={`${import.meta.env.BASE_URL}avatars/avatar-${String(level).padStart(2, '0')}.png`}
                alt={`Avatar: ${rank}`}
                onError={(e) => { e.target.style.display = 'none' }}
            />
          <h1>Velkommen om bord {rank} {nickname}!</h1>
        </header>
    )
}

export default Header