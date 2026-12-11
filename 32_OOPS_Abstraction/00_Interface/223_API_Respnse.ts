// interface. used in API Testing

interface APIResponse{
    statusCode: number;
    body?: string;
    headers?:object;
    responseTime:number;
}

// GET --> body optional
// POST --> Important

const responseDataGET: APIResponse = {
statusCode:200,
responseTime: 200
}

const responseDataPOST: APIResponse = {
    statusCode:200,
    body : "{'name':'bips'}",
    responseTime: 200,
    headers : {}
}
