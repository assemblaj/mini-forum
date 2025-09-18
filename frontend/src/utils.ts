export function validatePostId(idString:string | undefined): number | null {
    if (idString && idString !== undefined) {
        if ((+(idString)) !== undefined){
            return  +(idString); 
        } 
    } 
    return null 
}

