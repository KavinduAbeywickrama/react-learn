import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Form from "./components/FormExample";
import ShowHideTextExample from "./components/ShowHideTextExample";
import UseRefExample from "./components/UseRefExample";
import TimerExample from "./components/TimerExample";
import RLifeCycleExample from "./components/RLifeCycleExample";
import FetchExample from "./components/FetchExample";
import UseCallBackExample from "./components/UseCallBackExample";
import UseMemoExample from "./components/UseMemoExample";
import UseLocationExample from "./components/UseLocationExample";
import Home from "./components/Home";
import About from "./components/About";
import Profile from "./components/Profile";
import UseNavigationExample from "./components/UseNavigationExample";
import Success from "./components/Success";
import Landing from "./components/Landing";
import UseParamExample from "./components/UseParamExample";
import Product from "./components/Product";
import QueryParamExample from "./components/QueryParamExample";
import ReduxExample from "./components/ReduxExample";
import VirtualDomDemoExample from "./components/VirtualDomDemoExample";
import CustomHooksExample from "./components/CustomHooksExample";
import CustomUseFetchExample from "./components/hooks/CustomUseFetchExample";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/form" element={<Form />} />
        <Route path="/showhide" element={<ShowHideTextExample />} />
        <Route path="/useref" element={<UseRefExample />} />
        <Route path="/timer" element={<TimerExample />} />
        <Route path="/rlc" element={<RLifeCycleExample />} />
        <Route path="/fetch" element={<FetchExample />} />
        <Route path="/callback" element={<UseCallBackExample />} />
        <Route path="/memo" element={<UseMemoExample />} />
        <Route path="/uselocation" element={<UseLocationExample />} />
        <Route path="/navigation" element={<UseNavigationExample />} />
        <Route path="/home" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/success" element={<Success />} />
        <Route path="/products" element={<UseParamExample />} />
        <Route path="/product/:id" element={<Product />} />
        <Route path="/filterproducts" element={<QueryParamExample />} />
        <Route path="/redux" element={<ReduxExample />} />
        <Route path="/virtual" element={<VirtualDomDemoExample />} />
        <Route path="/customhooks" element={<CustomHooksExample />} />
        <Route path="/customusefetch" element={<CustomUseFetchExample />} />
      </Routes>
    </Router>
  );
}

export default App;
