import'./App.css'
function TarjetaImagen(props) {
    return (
        <div>
            <h2>{props.titulo}</h2>
            <img src={props.src} alt={props.alt} className="mi-imagen" />
            <p>{props.descripcion}</p>
        </div>
    )
}

export default TarjetaImagen