
//  Se Genera el formulario del Registro del Libro
 import { Button } from '@mui/material';
 import {TextField, ButtonM, FormControlLabel, Stack} from '@mui/material';
 import { createTheme, ThemeProvider } from '@mui/material';

 // Constante Tema, es como función pero le pasamos las opciones como sea un diccionario
  const theme = createTheme({
    alette: {
      primary: {
        main:'#097beeff'  
      },
      secondary: {
        main:'#7c002bff'
      },
    },
  });

 function Formulario(Agregar) {
  const [libro, setLibro] = useState('');

  // Como lo enviamos
  const handleSubmit = ()=>{

    // Si la Tarea no está vacia
    if (libro.trim()){
            onAdd(libro);
            setLibro('');
        }
    };

   return (  
     <div style={{padding:20}} >
      <ThemeProvider theme={theme}>
          <Stack direction='row' spacing={2} sx={{my:2}}> 
            <TextField fullWidth 
                 label="Nuevo Libro" 
                 Value ={libro}     
                 onChange={(e)=>setLibro(e.target.value)} 
                 variant='outlined'/>
 
            <FormControlLabel control={<Checkbox/>} label="Registra Libros"/>
            <Button variant='contained'> Registrar  </Button>
        </Stack>
      </ThemeProvider> 
     </div>
   );
 }

 export default Formulario;




