import React from 'react'

export const Header = () => {
    const name = `Robert`

  return (
    <header>
        <h1 id="header-cust">Welcome <span id="txt-red">{name}</span> to the <span id="special">CodeCraft</span> Labs Intranet</h1>
        <nav>
            <ul>    
                <li><a href="index.html">Home</a></li>
                <li><a href="emp_mgmt.html">Employee Management</a></li>
                <li><a href="js3_sandbox.html">JS Sandbox</a></li>
            </ul>
        </nav>
    </header>
  )
}
