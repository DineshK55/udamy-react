import saleimg from "../assets/images/saleimg.jpg"






function Sale()
{
    return(

         <div className="sale-img">
            <img src={saleimg} alt="saleimg"></img>
            <div className="sale-image__offer">
                  <h1>Udemy flash sale! 24 hours to save</h1>
                  <p>Lifetime setttlement raa</p>
            </div>
        </div>
    )
}


export default Sale;