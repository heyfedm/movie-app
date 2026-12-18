export default function Footer(prop)
{
    return(
        <div style={{backgroundColor: "#1f5a6e", color: "#ebebebff" }}>
            <p>{prop.message}</p>
            <p style={{fontSize:"15px"}}>{prop.bottom}</p>
        </div>
    )
}