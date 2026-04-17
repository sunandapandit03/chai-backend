class ApiError extends Error{
    constructor(
        statusCode,
        message="wrong",
        errors=[],
        stack=""
){
        super(message),        //without this..trying to use error without creating it
        this.message=message,
        this.superCode=superCode,
        this.data=null,
        this.success=false,
        this.errors=errors
    }
}