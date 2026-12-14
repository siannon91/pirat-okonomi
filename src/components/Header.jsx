function Header({ nickname, rank }) {
    return (
        <header>
          <h1>Velkommen om bord {rank} {nickname}!</h1>
        </header>
    )
}

export default Header