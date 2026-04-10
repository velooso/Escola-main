import style from './DashboardCard.module.css'

function DashboardCard ({ label, value }) {
  return(
      <div className={style.card}>
        <p className={style.value}>{value}</p>
        <p className={style.label}>{label}</p>
      </div>
    )
}

export default DashboardCard ;