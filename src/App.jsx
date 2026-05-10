import Navbar from './components/Navbar';
import Content from './components/Content';
import Footer from './components/Footer';

function App() {
  return (
    <div>
      <Navbar />
      <div style={{ flex: 1 }}> 
        <Content />
      </div>
      <Footer />
 
    </div>
  );
}

export default App;