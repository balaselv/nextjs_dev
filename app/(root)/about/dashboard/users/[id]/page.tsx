import React from 'react'

const UserDetails = async({ params }:{params: Promise<{id:string}>}) => {
    const {id} = await params;
  return (
    <h5><b>Showing details for the User #{id}</b></h5>
  )
}

export default UserDetails;