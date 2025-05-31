import Footer from './components/Footer'
import Manager from './components/Manager'
import Navbar from './components/Navbar'
import './index.css'

function App() {

  return (
    <div className="relative min-h-screen w-full overflow-hidden">
   <div className="absolute inset-0 -z-10 w-full h-full bg-[radial-gradient(125%_125%_at_50%_10%,#000000_40%,#63e_100%)]"></div>
   <Navbar/>
   <div className='max-w-5xl m-auto px-4'>
   <Manager/>
   </div>
   <Footer/>
    </div>
  )
}

export default App

// STRUCTURE TO MAKE SUCH APPS
// App.jsx or your main layout file

// function App() {
//   return (
//     <div className="relative min-h-screen w-full overflow-hidden">
//      
//  {/* Background */}


//       <div className="absolute inset-0 -z-10 w-full h-full bg-[radial-gradient(125%_125%_at_50%_10%,#000000_40%,#63e_100%)]"></div>


//    {/* Page content */}


//       <div className="max-w-5xl mx-auto px-4">

//         <Navbar />
//         <PasswordManager />
//         <Footer />

//       </div>
//     </div>
//   );
// }
