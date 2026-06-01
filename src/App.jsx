function App() {

  return (
    //global container 
      <div className="flex items-center justify-center min-h-screen bg-rose-100 ">
        {/*container */}
        <div className=" relative flex md:flex-row rounded-2xl  bg-white">
          {/*login container */}
          <div className="flex flex-col p-5 ">
            <div className="text-xl ">
                <h1 className="text-3xl font-bold ">Log In</h1>
            </div>
            <div className="py-4">
                  <p className="text-sm w-85">Log in to your account to upload or download pictures, videos or music</p>
             </div>
             <input type="text" placeholder="Enter your email address " className="border p-4 rounded mt-7 " />
             <div className="flex flex-col md:flex-row mt-5  md:justify-around">
                <p className="flex my-5 justify-center text-sky-500">Forgot Password?</p>
             <button className="bg-sky-400 p-3 w-full md:w-1/3  rounded text-white font-bold cursor-pointer hover:-translate-y-0.5 duration-300 active:scale-95 hover:bg-sky-500/90 ">Next <i class="ri-arrow-right-line text-lg"></i></button>
             </div>
            <div className="border-b mt-12  border-b-zinc-300"></div>
            <p className="flex justify-center text-sm text-gray-400 my-5">or log in with</p>
            <div className="flex flex-col md:flex-row md:gap-5 md:justify-center space-y-5 md:space-y-0">
              <button className="border rounded p-2 border-gray-300 hover:-translate-y-0.5 duration-300 md:w-1/2 flex justify-center gap-1"> <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" id="Facebook--Streamline-Svg-Logos" height="24" width="24">
  <desc>
    Facebook Streamline Icon: https://streamlinehq.com
  </desc>
  <path fill="#1877f2" d="M23.75 12C23.75 5.51065 18.48935 0.25 12 0.25S0.25 5.51065 0.25 12c0 5.864775 4.2968 10.725775 9.91405 11.60725V15.396475H7.180675V12h2.983375V9.411325c0 -2.94485 1.7542 -4.571475 4.43815 -4.571475 1.28555 0 2.630225 0.229475 2.630225 0.229475v2.891625h-1.48165c-1.45965 0 -1.914825 0.905725 -1.914825 1.83495V12h3.258775l-0.52095 3.396475H13.83595V23.60725C19.4532 22.725775 23.75 17.864775 23.75 12Z" stroke-width="0.25"></path>
  <path fill="#ffffff" d="M16.573775 15.396475 17.094725 12H13.83595v-2.2041c0 -0.929225 0.455175 -1.83495 1.914825 -1.83495h1.48165V5.069325s-1.344675 -0.229475 -2.630225 -0.229475c-2.68395 0 -4.43815 1.626625 -4.43815 4.571475V12H7.180675v3.396475h2.983375V23.60725C10.762275 23.701125 11.375425 23.75 12 23.75c0.624575 0 1.237725 -0.048875 1.83595 -0.14275V15.396475h2.737825Z" stroke-width="0.25"></path>
</svg> Facebook </button>
              <button className="border rounded p-2 border-gray-300 hover:-translate-y-0.5 duration-300 flex justify-center gap-1 md:w-1/2"><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" id="Google-Icon--Streamline-Svg-Logos" height="24" width="24">
  <desc>
    Google Icon Streamline Icon: https://streamlinehq.com
  </desc>
  <path fill="#4285f4" d="M23.5151 12.2611c0 -0.9661 -0.0784 -1.6711 -0.24805 -2.4022H12.2351v4.3605h6.4755c-0.1305 1.08365 -0.8355 2.7156 -2.4022 3.8122l-0.02195 0.146 3.4881 2.702175 0.24165 0.024125c2.2194 -2.04975 3.4989 -5.0656 3.4989 -8.6428Z" stroke-width="0.25"></path>
  <path fill="#34a853" d="M12.234975 23.75c3.17245 0 5.83575 -1.0445 7.7811 -2.8461L16.308275 18.031625c-0.9922 0.69195 -2.3239 1.175 -4.0733 1.175 -3.1072 0 -5.7444 -2.049675 -6.6845 -4.882725l-0.137775 0.0117L1.7857125 17.14255l-0.0474325 0.13185C3.670475 21.112725 7.639375 23.75 12.234975 23.75Z" stroke-width="0.25"></path>
  <path fill="#fbbc05" d="M5.550625 14.3239c-0.248075 -0.7311 -0.391625 -1.5145 -0.391625 -2.3239 0 -0.8095 0.143575 -1.5928 0.378575 -2.3239l-0.006575 -0.1557L1.858565 6.66835l-0.120155 0.05715C0.9420575 8.3183 0.4851075 10.10695 0.4851075 12c0 1.89305 0.45695 3.6816 1.2533025 5.2744l3.812215 -2.9505Z" stroke-width="0.25"></path>
  <path fill="#eb4335" d="M12.234975 4.7933c2.20635 0 3.69465 0.95305 4.5433 1.7495L20.094375 3.305C18.057775 1.41195 15.407425 0.25 12.234975 0.25 7.639375 0.25 3.670475 2.8872 1.73828 6.7255L5.537425 9.6761c0.95315 -2.83305 3.59035 -4.8828 6.69755 -4.8828Z" stroke-width="0.25"></path>
</svg>Google </button>
            </div>
          </div>
          <div className="flex items-center justify-center bg-blue-100 rounded-full w-9 h-9 cursor-pointer active:scale-90 duration-200 hover:-translate-y-1 absolute top-5 right-3">
                  <i class="ri-close-line "></i>
          </div>
          {/*image container */}
         
            <img src="https://images.unsplash.com/photo-1668110648714-1070e851f855?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8dW5kZXIlMjB3YXRlciUyMGJhY2tncm91bmR8ZW58MHx8MHx8fDA%3D" alt="" className="hidden md:block w-90 rounded-r-2xl"  />
    
        </div>
      </div>
  )
}

export default App
