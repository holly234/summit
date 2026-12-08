// material-ui
import { useTheme } from '@mui/material/styles';

// project imports

/**
 * if you want to use image instead of <svg> uncomment following.
 *
 * import logoDark from 'assets/images/logo-dark.svg';
 * import logo from 'assets/images/logo.svg';
 *
 */

// ==============================|| LOGO SVG ||============================== //

export default function Logo() {
  const theme = useTheme();

  return (
    /**
     * if you want to use image instead of svg uncomment following, and comment out <svg> element.
     *
     * <img src={colorScheme === ThemeMode.DARK ? logoDark : logo} alt="Summit" width="100" />
     *
     */
    <svg width="118" height="32" viewBox="0 0 118 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M2 26 L13 6 L21 18 L26 10 L32 26 Z" fill={theme.vars.palette.primary.main} />
      <text x="38" y="23" fontFamily="Poppins, Inter, sans-serif" fontSize="19" fontWeight="700" fill={theme.vars.palette.grey[900]}>
        Summit
      </text>
    </svg>
  );
}
