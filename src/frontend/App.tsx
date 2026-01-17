import { useEffect, useState } from 'react'
import Navbar from './components/Navbar';




function App() {
  const [pcInfo, setPcInfo] = useState<PcInfo|null>(null);
useEffect(() => {
  const unsubscribe = window.electron.onPcInfo((data) => {
    // console.log(data);
    setPcInfo(data);
  });

  return unsubscribe;
}, []);



  return (
    <div className='bg-[#F0F4F9]'>
      <Navbar pcInfo={pcInfo}/>
    </div>
  )
}

export default App
