import { Typography, Box, Button } from "@mui/material";

import { useSelector, useDispatch } from "react-redux";
import { Acciones } from '../store/authSlice'
import type { RootState } from "../store";
import { useNavigate } from "react-router-dom";

export default function Home() {
  //Inicializamos el dispatch y el navigate
   const dispatch = useDispatch();
  const navigate = useNavigate();

  //Obtenemos datos
  const datos = useSelector((state: RootState) => state.authentificator);

  //Mostramos por consola los datos como pide
  console.log("Datos del store: " + datos.userName  + " , "  + datos.userRol);

  //Funcion que cierra la sesion y navega
  const cierreSesion = () => {
    dispatch(Acciones.logout());
    navigate('/');
  }

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h3">
        
        Bievenido { datos.userName} on Rol: {datos.userRol}
      </Typography>

      <Button 
        variant="contained" 
        color="error"
        onClick={cierreSesion}
        >
          Salir
        </Button>

    </Box>
  );
}
