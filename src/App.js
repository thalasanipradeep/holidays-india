// App.js
import React from 'react';
import './styles/GlobalComponents.css';
import Sidebar from './components/Sidebar';
import HeaderTabs from './components/HeaderTabs';
import PackageTabs from './components/PackageTabs';
import SearchFilters from './components/SearchFilters';
import RouteInfo from './components/RouteInfo';
import FareSummary from './components/FareSummary';
import FlightList from './components/FlightList';
import './App.css';

function App() {
  return (
    <div className="app">
      <Sidebar />
      <div className="main-content">
        <div className="content-header">
          <HeaderTabs />
          <PackageTabs />
        </div>
        <SearchFilters />
        <RouteInfo />
        <FareSummary />
        <FlightList />
      </div>
    </div>
  );
}

export default App;
