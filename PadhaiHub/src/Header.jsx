import logo from './assets/PadhaiHub-brand-kit/png/horizontal-primary-1200.png'
function Header(){
    return(
        <header>
            <img src={logo} width="200" height="50" align="left" alt="Login" />
            <h1>Welcome to PadhaiHub</h1>
            <nav>
                <ul>
                    <li><a href="#">Home</a></li>
                    <li><a href="#">About</a></li>
                    <li><a href="#">Contact</a></li>
                </ul>
            </nav>
            <hr></hr>
        </header>
    );

}
export default Header