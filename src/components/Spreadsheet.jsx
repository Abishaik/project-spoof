import { useState, useRef, useEffect } from 'react'
import './Spreadsheet.css'

const ROWS = 10
const COLS = 10

// Fun calculation function - intentionally wrong!
const calculateFormula = (formula, cells) => {
  try {
    // Remove = sign
    let expression = formula.substring(1).trim()
    
    // Replace cell references (A1, B2, etc.) with their values
    const cellRegex = /([A-J])([1-9]|10)/gi
    let match
    while ((match = cellRegex.exec(expression)) !== null) {
      const col = match[1].toUpperCase().charCodeAt(0) - 65
      const row = parseInt(match[2]) - 1
      const cellValue = cells[row]?.[col]?.value || 0
      expression = expression.replace(match[0], cellValue)
    }
    
    // Fun bug: Sometimes add random numbers!
    const randomBug = Math.random()
    if (randomBug > 0.7) {
      // 30% chance of adding a random number
      expression = `(${expression}) + ${Math.floor(Math.random() * 10)}`
    } else if (randomBug > 0.4) {
      // 30% chance of subtracting a random number
      expression = `(${expression}) - ${Math.floor(Math.random() * 5)}`
    }
    
    // Evaluate the expression
    const result = Function('"use strict"; return (' + expression + ')')()
    
    // Sometimes return wrong result
    if (Math.random() > 0.6) {
      return Math.round(result * (0.8 + Math.random() * 0.4))
    }
    
    return Math.round(result * 100) / 100
  } catch (error) {
    return '#ERROR!'
  }
}

const Spreadsheet = () => {
  const [cells, setCells] = useState(() => {
    // Initialize 10x10 grid
    const grid = []
    for (let i = 0; i < ROWS; i++) {
      grid[i] = []
      for (let j = 0; j < COLS; j++) {
        grid[i][j] = { value: '', formula: '', display: '' }
      }
    }
    return grid
  })
  
  const [selectedCell, setSelectedCell] = useState({ row: 0, col: 0 })
  const [editingCell, setEditingCell] = useState(null)
  const [editValue, setEditValue] = useState('')
  const inputRef = useRef(null)

  const getColumnLabel = (col) => String.fromCharCode(65 + col) // A, B, C, etc.

  const handleCellClick = (row, col) => {
    setSelectedCell({ row, col })
    setEditingCell({ row, col })
    setEditValue(cells[row][col].formula || cells[row][col].value)
    setTimeout(() => inputRef.current?.focus(), 0)
  }

  const handleCellChange = (row, col, value) => {
    const newCells = [...cells]
    const cell = { ...newCells[row][col] }
    
    if (value.startsWith('=')) {
      // It's a formula
      cell.formula = value
      const result = calculateFormula(value, cells)
      cell.display = result
      cell.value = result
    } else {
      // Regular value
      cell.value = value
      cell.formula = ''
      cell.display = value
    }
    
    newCells[row][col] = cell
    setCells(newCells)
  }

  const handleKeyDown = (e, row, col) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      handleCellChange(row, col, editValue)
      setEditingCell(null)
      
      // Move to next row
      if (row < ROWS - 1) {
        setSelectedCell({ row: row + 1, col })
        setTimeout(() => {
          setEditingCell({ row: row + 1, col })
          setEditValue(cells[row + 1][col].formula || cells[row + 1][col].value)
        }, 0)
      }
    } else if (e.key === 'Escape') {
      setEditingCell(null)
    } else if (e.key === 'ArrowUp' && row > 0) {
      e.preventDefault()
      setSelectedCell({ row: row - 1, col })
      setEditingCell({ row: row - 1, col })
      setEditValue(cells[row - 1][col].formula || cells[row - 1][col].value)
    } else if (e.key === 'ArrowDown' && row < ROWS - 1) {
      e.preventDefault()
      setSelectedCell({ row: row + 1, col })
      setEditingCell({ row: row + 1, col })
      setEditValue(cells[row + 1][col].formula || cells[row + 1][col].value)
    } else if (e.key === 'ArrowLeft' && col > 0) {
      e.preventDefault()
      setSelectedCell({ row, col: col - 1 })
      setEditingCell({ row, col: col - 1 })
      setEditValue(cells[row][col - 1].formula || cells[row][col - 1].value)
    } else if (e.key === 'ArrowRight' && col < COLS - 1) {
      e.preventDefault()
      setSelectedCell({ row, col: col + 1 })
      setEditingCell({ row, col: col + 1 })
      setEditValue(cells[row][col + 1].formula || cells[row][col + 1].value)
    }
  }

  useEffect(() => {
    if (editingCell && inputRef.current) {
      inputRef.current.focus()
      inputRef.current.select()
    }
  }, [editingCell])

  return (
    <div className="spreadsheet-container">
      {/* Toolbar */}
      <div className="toolbar">
        <div className="toolbar-left">
          <div className="logo">📊 Sheets Spoof</div>
        </div>
        <div className="toolbar-center">
          <div className="formula-bar">
            <span className="cell-reference">
              {getColumnLabel(selectedCell.col)}{selectedCell.row + 1}
            </span>
            <input
              ref={inputRef}
              type="text"
              className="formula-input"
              value={editValue}
              onChange={(e) => setEditValue(e.target.value)}
              onKeyDown={(e) => handleKeyDown(e, selectedCell.row, selectedCell.col)}
              onBlur={() => {
                if (editingCell) {
                  handleCellChange(editingCell.row, editingCell.col, editValue)
                  setEditingCell(null)
                }
              }}
              placeholder="Enter value or formula (e.g., =A1+B2)"
            />
          </div>
        </div>
        <div className="toolbar-right">
          <div className="fun-badge">🎲 Fun Mode: Calculations may be wrong!</div>
        </div>
      </div>

      {/* Spreadsheet Grid */}
      <div className="spreadsheet-wrapper">
        <div className="spreadsheet">
          {/* Column Headers */}
          <div className="header-row">
            <div className="corner-cell"></div>
            {Array.from({ length: COLS }, (_, i) => (
              <div key={i} className="header-cell">
                {getColumnLabel(i)}
              </div>
            ))}
          </div>

          {/* Data Rows */}
          {Array.from({ length: ROWS }, (_, row) => (
            <div key={row} className="data-row">
              <div className="row-header">{row + 1}</div>
              {Array.from({ length: COLS }, (_, col) => {
                const isSelected = selectedCell.row === row && selectedCell.col === col
                const isEditing = editingCell?.row === row && editingCell?.col === col
                
                return (
                  <div
                    key={col}
                    className={`cell ${isSelected ? 'selected' : ''} ${isEditing ? 'editing' : ''}`}
                    onClick={() => handleCellClick(row, col)}
                  >
                    {isEditing ? (
                      <input
                        ref={isEditing ? inputRef : null}
                        type="text"
                        className="cell-input"
                        value={editValue}
                        onChange={(e) => setEditValue(e.target.value)}
                        onKeyDown={(e) => handleKeyDown(e, row, col)}
                        onBlur={() => {
                          handleCellChange(row, col, editValue)
                          setEditingCell(null)
                        }}
                        autoFocus
                      />
                    ) : (
                      <span className="cell-content">
                        {cells[row][col].display || ''}
                      </span>
                    )}
                  </div>
                )
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Spreadsheet

