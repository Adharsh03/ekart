import Image from "next/image"

export default function CartCard(){
    return(
        <div>
             <div>
                <Image src={""} height={100} width={100} alt="Product Image"/>
                {/* {qty} */}
             </div>

            <div>
                <h3>title</h3>
                <p>description</p>

                <button>REMOVE</button>
            </div>

            <p>Deliver by Thu Dec 4</p>

        </div>
    )
}