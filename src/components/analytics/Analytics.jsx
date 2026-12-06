import { useEffect, useState } from "react"
import { getHistoryData } from "../../services/historicalBudget"
import { calculateAverageDailyExpense, calculateAverageIncrease } from '../../services/dailyBudget'
import LineGraph from "./components/line-graph/LineGraph"
import './Analytics.css'

export default function Analytics({ saveCount }) {
        const [ historyData, setHistoryData ] = useState(getHistoryData())
        const currentDate = new Date()
        const currentMonthData = historyData.filter(data => 
                new Date(data.date).getMonth() === currentDate.getMonth() && new Date(data.date).getFullYear() === currentDate.getFullYear()
        )

        /* useState updates triggers the component to re render and run again
          which causes the regular variables belor to recalculate
          useState's value is preserved through re renders so when compnent runs again its value is not updated
         */
        const avgDailyExpense = calculateAverageDailyExpense(
                currentMonthData.map(data => data.currentTotalBudget)
        )
        const avgDailyBudgetIncrease = calculateAverageIncrease(
                currentMonthData.map(data => data.dailyBudget)
        )

        // const [ avgDailyExpense, setAvgDailyExpense ] = useState(getAverageDailyExpense)
        // const [ avgDailyBudgetIncrease, setAvgDailyBudgetIncrease ] = useState(getAverageDailyBudgetIncrease)
        const [ toggleOn, setToggleOn ] = useState(false)
       
        useEffect(() => {
                setHistoryData(getHistoryData())
        }, [saveCount])
        
        // useEffect(() => {
        //         setAvgDailyExpense(getAverageDailyExpense)
        //         setAvgDailyBudgetIncrease(getAverageDailyBudgetIncrease)
        //         console.log({currentMonthData, historyData})
        // }, [historyData])

        return (
                <section className="analytics">
                        <button className="analytics__toggle__button" onClick={() => setToggleOn(prev => !prev)}>
                                Analytics
                                <span className={`material-symbols-outlined analytics__toggle__icon ${toggleOn ? 'rotate-up' : ''}`}>arrow_drop_down</span>
                        </button>
                        {toggleOn &&
                                <div className={`analytics__toggle animate-toggle`}>
                                        <div className="analytics__section">
                                                <p className="analytics__label">Daily Budget</p>
                                                <LineGraph historyData={currentMonthData} label={'Daily Budget'} type={'dailyBudget'}/>
                                        </div>

                                        <div className="analytics__section">
                                                <p className="analytics__label">Total Budget</p>
                                                <LineGraph historyData={currentMonthData} label={'Total Budget'} type={'totalBudget'}/>
                                        </div>
                                        <section className="indicators">
                                                <section className="average-daily-expense indicator">
                                                        <h2>{avgDailyExpense}</h2>
                                                        <p className="indicator__peso-label">pesos</p>
                                                        <p className="indicator__label">Average Daily Expense</p>
                                                </section>
                                                <section className="average-daily-budget-increase indicator">
                                                        <h2
                                                                style={{color: `${avgDailyBudgetIncrease >= 0 ? '#00c649' : '#cd0000'}`}}
                                                        >{avgDailyBudgetIncrease > 0 ? 
                                                                `+${avgDailyBudgetIncrease}` 
                                                                :
                                                                avgDailyBudgetIncrease}
                                                        </h2>
                                                        <p className="indicator__peso-label">pesos</p>
                                                        <p className="indicator__label">Average Increase on Daily Budget</p>
                                                </section>
                                        </section>
                                </div>
                        }
                </section>
        )
}