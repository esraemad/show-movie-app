import React from 'react'

function ErrorMessage( { message } ) {
  return (
    <div>
      <p className="error"> 😕 Error: {message}</p>
    </div>
  )
}

export default ErrorMessage
