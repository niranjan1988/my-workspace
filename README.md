1. Create NX workspace - a folder with nx.json is a nx workspsace
2. Place apps libraries in folders as per our preference i.e. all apps in apps folder, libs in library or package folder.
3. Add below code in package.json to inform the placement of package manager workspaces
    "workspaces": [
        "apps/*",
    ]
4. Add build command in package.json at root to build all the libraries
 "build": "nx run-many -t build --parallel=false",  => t indicates target
5. The app project in the package manager workspace i.e. angular workspace will be able to use components with deep imports 
   from the library in same workspace.
6. To import components from other library with shorthand notation. Place this in each workspace package.json
   "paths": {
   "@workspace-name/library": ["../lib-workspace/projects/lib/src/public-api.ts"],
   "@workspace-name/video": ["../vid-workspace/projects/lib/src/public-api.ts"]
   },
    when the list grows too big, we can use wild card list
   "paths": {
   "@workspace-name/*": ["../*-workspace/projects/lib/src/public-api.ts"]
   },
7. The components inside other workspaces is imported as @workspace-name/library
  The name of library should be '@workspace-name/library' to avoid naming collisions
8. To enable caching for target operations like build, test update nx.json with
  "targetDefaults": {
      "build": {
        "cache": true
      },
      "test": {
        "cache": true
      }
    }
9. To make all projects use the same node_modules, move the dependencies to root package.json
10. Create dist files inside common folder by setting same parent folder
    "dest": "../../../../dist/lib"

Notes:
Paths are the alias names for path names in imports.
References say the order of dependencies b/w different libraries and projects.
Nx generates these references automatically.




    
