import loader2 from '/loader2.gif'

const Notfound = () => {
  return (
    <div className='w-full h-full bg-zinc-900 flex justify-center items-center  bg-black'>
        <img className='h-[40%] absolute top-25  object-cover ' src={loader2} alt="" />
    </div>
  )
}

export default Notfound;