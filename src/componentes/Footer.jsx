import React from "react";
import {Box, Container, Typography, Grid, Link}   from "@mui/material";

const Footer = () =>{
    return (
        <Box
            component="footer"
            sx={{
                backgroundColor: 'primary.main',
                alignItems:"center",
                alignContent:"center",
                color: 'white',
                py: 1,
                mt: 'auto'
            }}
        >
            <Container  maxWidth='lg'>
                <Grid container spacing={2} sx={{alignItems:"initial"}}>
                    {/* Lo que va en le footer */}
                    <Grid  >
                        <Typography variant='h6' gutterBottom >
                         Contacto
                        </Typography>
                        <Typography variant='body2' >
                         Email: lobitotravieso@gmail.com
                        </Typography>
                        <Typography variant='body2' >
                         Telefono: (506)8323-5430
                        </Typography>
                        <Typography variant='body2' >
                         Todos los derechos reservados
                        </Typography>
                    </Grid>
                </Grid>
            </Container>   
        </Box>
    );
};

export default Footer;