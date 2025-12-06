import pp from './assets/React__pp.webp'
function Card(){
    return(
        <div className="card">
            <img className='card-img' src={pp} alt='Profile Pic'></img>
            <h2 className='card-title'>LOlsama</h2>
            <p className = 'card-text'>i gottta learn React and play SIFU</p>
        </div>  
    )
}
  export default Card;