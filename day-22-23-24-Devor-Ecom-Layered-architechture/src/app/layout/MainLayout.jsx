import {Outlet} from 'react-router'
import NavBar from '../../shared/ui/components/NavBar'
const MainLayout = () => {
  return (
    <div className='p-2 flex flex-col gap-4'>
        <NavBar />
        <div>
        <Outlet/>
        </div>
    </div>
  )
}

export default MainLayout