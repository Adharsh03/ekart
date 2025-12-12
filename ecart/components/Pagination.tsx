"use client"

interface PaginationProps {
    page:number,
    totalPage: number,
    onPageChange: (page:number)=>void;
}

export default function Pagination({page, totalPage, onPageChange}:PaginationProps){
    return(
        <div className="flex justify-center items-center gap-4 mb-2">
            <button onClick={()=> onPageChange(page-1)} className="px-4 py-2 rounded bg-gray-200 disabled:opacity-50 hover:bg-gray-500" disabled={page===1}>
                previous
            </button>

            <div className="flex gap-2">
                {
                    Array.from({length: totalPage},(_,i)=> (
                        <button className={`px-3 py-1 rounded ${page===i+1 ? "bg-black text-white":"bg-white"}`} key={i} onClick={()=> onPageChange(i+1)}>{i+1}</button>
                    ))
                }
            </div>

            <button className="px-4 py-2 rounded bg-gray-200 hover:bg-gray-500" onClick={()=>onPageChange(page+1)} disabled={page===totalPage}>Next</button>
        </div>
    )
}