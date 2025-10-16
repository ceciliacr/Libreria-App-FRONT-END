import { Card, CardContent, CardMedia, Typography } from "@mui/material";

export default function InfoCard({librosCon}){
    return(

        <Card sx={{ maxWidth: 345, margin: '20px auto' }}>
        <CardMedia
            component='img'
            height='50'
            image='./componentes/imagen/Portada4.png'
            alt="Ilustracion de un libro"
        />
        {librosCon.map((libro) => (
            <CardContent key={libro._id} sx={{ alignContent: "center" }}>
            <Typography gutterBottom variant="h5"> Titulo: {libro.titulo}</Typography>
            <Typography variant="body2" color="text.seconday"> Autor: {libro.autor} </Typography>
            <Typography variant="body2" color="text.seconday"> Editorial: {libro.editorial} </Typography>
            <Typography variant="body2" color="text.seconday"> Categoria: {libro.categoria} </Typography>
            <Typography variant="body2" color="text.seconday"> Año Publicación: {libro.anoPublicacion} </Typography>
            </CardContent>
        ))}
        </Card>

    );
}

