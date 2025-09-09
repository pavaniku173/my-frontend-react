import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function UserOrders() {
  const [count, setCount] = useState(0)
   const [data, setData] = useState(null);

  useEffect(() => {
    console.log('Dashboard mounted');
    fetch('http://localhost:8080/food-orders/getAll')
      .then(response => response.json())
      .then(data => {
        console.log('Dashboard data:', data);
        setData(data);
      })
      .catch(error => {
        console.error('Error fetching dashboard data:', error);
      });
    return () => {
      console.log('Dashboard unmounted');
      // Cleanup code can go here if needed
    };
  }
  , []);
  

  return (
    <>
      <div>
        {data ? (
          <div>
            {data.map((item, index) => (
                <div key={index} className="card">
                <h3>{item.customerName}</h3>
                <p>Price: ${item.totalPrice}</p>
                <p>Description: {item.deliveryAddress}</p>
              </div>
            ))}
          </div>
        ) : (
          <p>Loading data...</p>
        )}
      </div>
    </>
  )
}

export default UserOrders;
