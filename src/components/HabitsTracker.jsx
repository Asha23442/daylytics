import { useState, useEffect } from 'react'
import { CheckCircle2, Plus, Trash2, X } from 'lucide-react'
import { habits as defaultHabits } from '../data/sampleData'
import './HabitsTracker.css'

const HabitsTracker = () => {
  const [habits, setHabits] = useState([])
  const [showAddForm, setShowAddForm] = useState(false)
  const [newHabit, setNewHabit] = useState({ name: '', icon: '✨', total: 7 })

  // Load habits from localStorage or use default
  useEffect(() => {
    const savedHabits = localStorage.getItem('lifeDashboard_habits')
    if (savedHabits) {
      setHabits(JSON.parse(savedHabits))
    } else {
      setHabits(defaultHabits)
      localStorage.setItem('lifeDashboard_habits', JSON.stringify(defaultHabits))
    }
  }, [])

  // Save habits to localStorage whenever they change
  useEffect(() => {
    if (habits.length > 0) {
      localStorage.setItem('lifeDashboard_habits', JSON.stringify(habits))
    }
  }, [habits])

  const totalHabits = habits.length
  const completedToday = habits.filter(h => h.completed === h.total).length
  const completionRate = totalHabits > 0 ? ((completedToday / totalHabits) * 100).toFixed(0) : 0

  const handleAddHabit = (e) => {
    e.preventDefault()
    if (newHabit.name.trim()) {
      const habit = {
        id: Date.now(),
        name: newHabit.name.trim(),
        icon: newHabit.icon || '✨',
        completed: 0,
        total: newHabit.total || 7,
        streak: 0,
      }
      setHabits([...habits, habit])
      setNewHabit({ name: '', icon: '✨', total: 7 })
      setShowAddForm(false)
    }
  }

  const handleDeleteHabit = (id) => {
    if (window.confirm('Are you sure you want to delete this habit?')) {
      setHabits(habits.filter(h => h.id !== id))
    }
  }

  const commonIcons = ['💪', '🧘', '📚', '📱', '✍️', '💧', '🏃', '🍎', '😴', '🎯', '📝', '🌱', '✨']

  return (
    <div className="dashboard-card habits-card">
      <div className="card-header">
        <div className="card-title">
          <CheckCircle2 size={24} color="var(--accent-success)" />
          <span>Habits Tracker</span>
        </div>
        <div className="completion-badge">{completionRate}%</div>
      </div>

      {!showAddForm ? (
        <button className="add-habit-button" onClick={() => setShowAddForm(true)}>
          <Plus size={20} />
          <span>Add New Habit</span>
        </button>
      ) : (
        <form className="add-habit-form" onSubmit={handleAddHabit}>
          <div className="form-header">
            <h3>Add New Habit</h3>
            <button type="button" className="close-button" onClick={() => setShowAddForm(false)}>
              <X size={20} />
            </button>
          </div>
          <div className="form-group">
            <label>Habit Name</label>
            <input
              type="text"
              value={newHabit.name}
              onChange={(e) => setNewHabit({ ...newHabit, name: e.target.value })}
              placeholder="e.g., Morning Exercise"
              required
              autoFocus
            />
          </div>
          <div className="form-group">
            <label>Icon</label>
            <div className="icon-selector">
              {commonIcons.map((icon) => (
                <button
                  key={icon}
                  type="button"
                  className={`icon-option ${newHabit.icon === icon ? 'selected' : ''}`}
                  onClick={() => setNewHabit({ ...newHabit, icon })}
                >
                  {icon}
                </button>
              ))}
            </div>
          </div>
          <div className="form-group">
            <label>Weekly Goal (days per week)</label>
            <input
              type="number"
              min="1"
              max="7"
              value={newHabit.total}
              onChange={(e) => setNewHabit({ ...newHabit, total: parseInt(e.target.value) || 7 })}
            />
          </div>
          <div className="form-actions">
            <button type="button" className="cancel-button" onClick={() => setShowAddForm(false)}>
              Cancel
            </button>
            <button type="submit" className="submit-button">
              Add Habit
            </button>
          </div>
        </form>
      )}

      <div className="habits-list">
        {habits.length === 0 ? (
          <div className="empty-state">
            <p>No habits yet. Add your first habit to get started! 🎯</p>
          </div>
        ) : (
          habits.map((habit) => {
            const percentage = (habit.completed / habit.total) * 100

            return (
              <div key={habit.id} className="habit-item">
                <div className="habit-header">
                  <div className="habit-info">
                    <span className="habit-icon">{habit.icon}</span>
                    <div>
                      <span className="habit-name">{habit.name}</span>
                      <span className="habit-streak">🔥 {habit.streak} day streak</span>
                    </div>
                  </div>
                  <div className="habit-actions">
                    <span className="habit-progress-text">
                      {habit.completed}/{habit.total}
                    </span>
                    <button
                      className="delete-habit-button"
                      onClick={() => handleDeleteHabit(habit.id)}
                      title="Delete habit"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
                <div className="progress-bar-container">
                  <div
                    className="progress-bar"
                    style={{
                      width: `${percentage}%`,
                      background: `linear-gradient(90deg, ${
                        percentage === 100 ? 'var(--accent-success)' : 'var(--accent-primary)'
                      }, ${
                        percentage === 100 ? 'var(--accent-success)' : 'var(--accent-secondary)'
                      })`,
                    }}
                  >
                    <div className="progress-glow"></div>
                  </div>
                </div>
              </div>
            )
          })
        )}
      </div>

      {habits.length > 0 && (
        <div className="insight">
          <p>
            Great job! You've completed {completedToday} out of {totalHabits} habits this week. 
            Keep the momentum going! 🚀
          </p>
        </div>
      )}
    </div>
  )
}

export default HabitsTracker
