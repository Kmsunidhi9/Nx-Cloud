export const generateToken = (payload: any) =>{
    const now = Math.floor(Date.now()/1000);

    const fullypayload = {
        ...payload,
        iat: now,
        exp: now + 60*5
    }; 

    const header = btoa(JSON.stringify({alg: "HS256", typ: "JWT"}));
    const body = btoa(JSON.stringify(fullypayload));
    
    return `${header}.${body}.signature`;
}; 

export const decodeToken = (token: string) => 
    JSON.parse(atob(token.split(".")[1]));


    export const isTokenValid = (token: string) => {
        try{
            const payload = decodeToken(token);
            return payload.exp > Math.floor(Date.now()/1000);
        } catch{
            return false;
        }
    }
