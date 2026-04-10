import { useEffect, useState } from 'react';
import { countStudents } from '../../../api/api';

import style from './AdminDash.module.css'
import DashboardCard from '../../layouts/DashInfos/DashboardCard ';

function AdminDashboard () {

  const [count, setCount] = useState(null)
  
  useEffect(() => {
    async function allStudents() {
      const data = await countStudents();
      console.log(data)

      if (data?.total !== undefined) {
      setCount(data.total);
      }
    } allStudents()
  }, []
);

  return(
    <div className={style.container}>
      <DashboardCard 
        value={count}
        label='Alunos'
      />
    </div>
  )
}
export default AdminDashboard;