// History tracking utility for audit trail
const history = []

export function addHistory(action, details) {
  const historyEntry = {
    id: Date.now(),
    action, // 'add', 'update', 'delete', 'stock', 'damaged', 'logout', etc.
    details,
    timestamp: new Date().toISOString()
  }
  
  history.push(historyEntry)
  
  // In a real app, this would be sent to an API
  // For now, we'll store in localStorage
  try {
    const storedHistory = JSON.parse(localStorage.getItem('actionHistory') || '[]')
    storedHistory.push(historyEntry)
    // Keep only last 1000 entries
    if (storedHistory.length > 1000) {
      storedHistory.shift()
    }
    localStorage.setItem('actionHistory', JSON.stringify(storedHistory))
  } catch (error) {
    // Failed to save history
  }
  
  return historyEntry
}

export function getHistory(limit = 100) {
  try {
    const storedHistory = JSON.parse(localStorage.getItem('actionHistory') || '[]')
    return storedHistory.slice(-limit).reverse()
  } catch (error) {
    return []
  }
}

export function clearHistory() {
  history.length = 0
  localStorage.removeItem('actionHistory')
}

