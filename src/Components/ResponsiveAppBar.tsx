import * as React from "react";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import Menu from "@mui/material/Menu";
import MenuIcon from "@mui/icons-material/Menu";
import Container from "@mui/material/Container";
import MenuItem from "@mui/material/MenuItem";
import CurrencyBitcoinIcon from "@mui/icons-material/CurrencyBitcoin";
import {
  FormControl,
  Select,
  SelectChangeEvent,
} from "@mui/material";
import { Link, useMatch, useNavigate } from "react-router-dom";
import { appContext, Currency } from "../Utils/AppContext";

const ResponsiveAppBar = () => {
  const [anchorElNav, setAnchorElNav] = React.useState<null | HTMLElement>(
    null
  );

  const handleOpenNavMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorElNav(event.currentTarget);
  };

  const handleCloseNavMenu = () => {
    setAnchorElNav(null);
  };

  const handleChange = (event: SelectChangeEvent) => {
    context.setCurrentCurrency(event.target.value as Currency);
  };

  const navigate = useNavigate();
  // la liste suit l'URL, y compris avec le bouton Retour
  const coinId = useMatch("/coin/:id")?.params.id;

  const context = React.useContext(appContext);
  const coinSelected = context.listCoins.some((coin) => coin.id === coinId)
    ? coinId
    : "";

  const handleChangeListCoins = (e: SelectChangeEvent<string>) => {
    navigate("/coin/" + e.target.value);
  };

  return (
    <AppBar position='static'>
      <Container maxWidth='xl'>
        <Toolbar disableGutters>
          <CurrencyBitcoinIcon
            sx={{ display: { xs: "none", md: "flex" }, mr: 1 }}
          />
          <Typography
            variant='h6'
            noWrap
            component={Link}
            to='/'
            sx={{
              mr: 2,
              display: { xs: "none", md: "flex" },
              fontFamily: "Roboto",
              fontWeight: 700,
              letterSpacing: ".3rem",
              color: "inherit",
              textDecoration: "none",
            }}>
            Crypto-Grapher
          </Typography>

          <Box sx={{ display: { xs: "flex", md: "none" } }}>
            <IconButton
              size='large'
              aria-label='Ouvrir le menu'
              aria-controls='menu-appbar'
              aria-haspopup='true'
              onClick={handleOpenNavMenu}
              color='inherit'>
              <MenuIcon />
            </IconButton>
            <Menu
              id='menu-appbar'
              anchorEl={anchorElNav}
              anchorOrigin={{
                vertical: "bottom",
                horizontal: "left",
              }}
              keepMounted
              transformOrigin={{
                vertical: "top",
                horizontal: "left",
              }}
              open={Boolean(anchorElNav)}
              onClose={handleCloseNavMenu}
              sx={{
                display: { xs: "block", md: "none" },
              }}>
              <MenuItem component={Link} to='/' onClick={handleCloseNavMenu}>
                Accueil
              </MenuItem>
              <MenuItem
                component={Link}
                to='/coin/bitcoin'
                onClick={handleCloseNavMenu}>
                Information devise
              </MenuItem>
              <MenuItem
                component={Link}
                to='/comparaison/'
                onClick={handleCloseNavMenu}>
                Comparaison devises
              </MenuItem>
            </Menu>
          </Box>

          <Typography
            variant='h6'
            noWrap
            component={Link}
            to='/'
            sx={{
              mr: 2,
              display: { xs: "flex", md: "none" },
              flexGrow: 1,
              fontFamily: "monospace",
              fontWeight: 700,
              letterSpacing: ".3rem",
              color: "inherit",
              textDecoration: "none",
              fontSize: "17px",
            }}>
            CGraph
          </Typography>
          <Box sx={{ flexGrow: 1, display: { xs: "none", md: "flex" } }}>
            <Box sx={{ margin: "0 1rem" }}>
              <Link to='/'>Accueil</Link>
            </Box>
            <Box sx={{ margin: "0 1rem" }}>
              <Link to='/coin/bitcoin'>Information devise</Link>
            </Box>
            <Box sx={{ margin: "0 1rem" }}>
              <Link to='/comparaison/'>Comparaison devises</Link>
            </Box>
          </Box>

          <FormControl>
            <Select
              id='select-coin'
              value={coinSelected}
              onChange={handleChangeListCoins}
              inputProps={{ "aria-label": "Devise" }}
              size='small'
              sx={{ minWidth: { xs: 100, md: 180 }, maxWidth: 180, mr: 1 }}>
              {context.listCoins.map((coin) => {
                return (
                  <MenuItem key={coin.id} value={coin.id}>
                    {coin.name}
                  </MenuItem>
                );
              })}
            </Select>
          </FormControl>
          <Box sx={{ flexGrow: { md: 1 }, display: "flex" }}>
            <Select
              id='select-currency'
              value={context.currentCurrency}
              onChange={handleChange}
              inputProps={{ "aria-label": "Monnaie" }}
              size='small'
              sx={{ mr: { md: "14px" } }}>
              <MenuItem value='USD'>USD</MenuItem>
              <MenuItem value='EUR'>EUR</MenuItem>
            </Select>
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
};
export default ResponsiveAppBar;
