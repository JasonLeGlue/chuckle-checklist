import "./App.css"

export const App = () => {
  return <>
          <div className="app-heading">
            <h1 className="app-heading-text">Header</h1>
          </div>
          <input
             className=""
             type="text"
             placeholder="New One Liner"
             onChange={(event) => {
              // What's the value of event?
              console.log(event)
            }}
          />

        </>
}
