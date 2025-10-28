import React from 'react'
import FolderIcon from '@mui/icons-material/Folder';

const FileAccept = () => {
   
    const rows = [
        { id: 1, lastName: 'Snowfile', firstName: 'word', email: 'Snow' },
        { id: 2, lastName: 'roadmap', firstName: 'word',email: 'Snow' },
        { id: 3, lastName: 'Lannister', firstName: 'pdf', email: 'Snow'  },
    
      ];
    return (
        <div> 
          
            <table>
            <thead>
              <tr>
                <th></th>
                <th>Name</th>
                <th>Kind</th>
                <th>member</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((file, index) => (
                <tr key={index}>
                  <td>
                   
                  </td>
                  <td><FolderIcon/>{file.lastName}</td>
                  <td>{file.firstName}</td>
                  <td>{file.email}</td>
                  <td>
                    
                  <button >
      Accept
    </button>
    
                      <button className='members' >
                       Reject
                      </button>
                   
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
         
        </div>
      )
}

export default FileAccept
