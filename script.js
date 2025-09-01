
const input=document.getElementById("text");

async function fetchApi(value)
{
    let response=await fetch(`https://api.github.com/users/${value}`);
    let result=await response.json();
    displayUser(result);
}

document.getElementById("btn").addEventListener("click",()=>{
    document.getElementById("second").innerHTML=`<span class="loader"></span>`
    document.getElementById("second").classList.remove("SecondDivHidden")
    document.getElementById("second").classList.add("SecondDiv")
    fetchApi(input.value)
});

function displayUser({
    avatar_url,
    name,
    bio,
    followers,
    following,
    public_repos,
    html_url
})
{
    if(!avatar_url)
    {
        document.getElementById("second").innerHTML="User Not Found"
        return
    }
    if(!bio)
    {
        bio="";
    }
    
        document.getElementById("second").innerHTML=
    `<div class="left">
          <img
            src=${avatar_url}
            alt=""
            class="image"
          />
          <p>${name}</p>
          <p>${bio}</p>
        </div>
        <div class="Right">
          <div class="FollowInfo">
            <div>
              <div>Followers</div>
              <div>${followers}</div>
            </div>
            <div>
              <div>Following</div>
              <div>${following}</div>
            </div>
            <div>
              <div>Repo</div>
              <div>${public_repos}</div>
            </div>
          </div>

          <a class="Profile" href=${html_url} target="_blank"><button class="Profile">View Profile</button></a>
        </div>`
    
    

}
