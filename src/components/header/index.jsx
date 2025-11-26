import logo from '../../assets/images/logo-restaurante 1.svg';
import './style.css';

export const Header = () => {
  return (
    <header>
        <img src={logo} alt="Logo: Aurora Gastro" />
        <nav className='nav-header'>
            <a href="">Home</a>
            <a href="">Cardápio</a>
            <a href="">Sobre Nós</a>
            <a href="">Contato</a>
        </nav>
        <nav className='container-btn-header'>
            <a href="">Reservar Agora</a>
        </nav>
    </header>
  );
}