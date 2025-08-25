const users=[
    {username:'alice',id:10},
    {username:'john',id:11},
    {username:'arvind',id:12},
    {username:'pusha',id:13}]
    
    function getUser(userId){
        return new Promise((resolve,reject)=>{
            setTimeout(()=>{
                const findUser = 
                users.find((user)=>user.id===userId)
                if(findUser) {
                    resolve(findUser);
                } else {
                    reject(`Invalid User Id,${userId}`);
                }
            },200)
      })
    }
    getUser(10)
    .then((response)=>{
        console.log("user details", response)
    }).
    catch((err)=>console.log("catch error in user info: ",err))