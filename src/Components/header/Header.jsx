
import styles from './Header.module.css';
import useLocalStorage from '../../hooks/useLocalStorage';
import { useEffect } from 'react';


const Header = () => {
   
const {theme,toggleTheme} = useLocalStorage();

useEffect(()=>{
    document.documentElement.dataset.theme = theme
},[theme])
   

    return (
        <header className={styles.header} >
            <div className={styles.inner}>
                <span className={styles.brand}>Blogs</span>

                <button className={styles.toggle} onClick={toggleTheme}>Dark Mode</button>
            </div>

        </header>
    )
}

export default Header;