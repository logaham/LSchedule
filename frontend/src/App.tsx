import Sidebar from './components/Sidebar'
import Schedule from './components/Schedule'
import './styles/App.css'

function App() {

  return (
    <>
      <div className='page-layout'>
        <Sidebar />
        <Schedule />
      </div>
    </>
  )
}

export default App
