import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Login } from './components/login/login.jsx'
import '../node_modules/bootstrap/dist/css/bootstrap.css';
import '../node_modules/bootstrap-icons/font/bootstrap-icons.css';
import './components/netflix/netflix-index.jsx'
import { NetflixIndex } from './components/netflix/netflix-index.jsx'
import { DataBinding } from './components/databinding.jsx'
import { AmazonDataBinding } from './components/amazondb.jsx'
import { Datebinding } from './components/datetime.jsx'
import { XMLdatabinding } from './components/xmldatabinding.jsx'
import { EventBinding } from './components/event-binding/event-binding.jsx'
import { EventPropaga } from './components/event-binding/event-propagation.jsx'
import { MouseDemo } from './components/mouse-demo/mouse-demo.jsx'
import { MouseAnimation } from './components/mouse-animations/mouse-animations.jsx'
import { MouseMove } from './components/mouse-move/mouse-move.jsx'
import { KeyDemo } from './components/key-demo/key-demo.jsx'
import { EmiCalculator } from './components/emi-calculator/emi-calculator.jsx'
import { ButtonDemo } from './components/button-demo/button-demo.jsx'
import { DebounceDemo } from './components/debounce-demo/debounce-demo.jsx'
import { ThrottleDemo } from './components/throttle-demo/throttle-demo.jsx'
import { StopWatch } from './components/throttle-demo/stop-watch.jsx'
import { CarouselDemo } from './components/carousel-demo/carousel-demo.jsx'
import { FormDemo } from './components/form-demo/form-demo.jsx'
import { FormikDemo } from './components/formik-demo/fromik-demo.jsx'
import { FormikYup } from './components/formik-yup-demo/formik-yup.jsx'
import { FormikComponents } from './components/formikComponents/formikComponents.jsx'
import { HookUseform } from './components/hook-useform/hook-useform.jsx'
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HookUseform/>
  </StrictMode>,
)
