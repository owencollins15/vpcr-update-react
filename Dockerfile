#start from a node.js Image, FROM tells docker which image to pull
FROM node:lts-alpine 
#WORKDIR container switches to usr/src/app  and creates them if they dont exist
WORKDIR /usr/src/app
#COPY tells the builder to copy the files from the host machine into the container
COPY ["package.json", "package-lock.json*", "npm-shrinkwrap.json*", "./"]
#installs dependencies and moves them (node_modules) to their parent directory
RUN npm install --silent && mv node_modules ../
#copy the rest of my app files (my jsx/js files)
COPY . .
#tells node and its frameworks(react) to optimize app for users , minifies assets(my js files) and keeps deployment size small and safe
ENV NODE_ENV=production
#expose states which ports the application can run on
EXPOSE 3000
#give node user ownership of app files
RUN chown -R node /usr/src/app
#runs app securely
USER node
#command that runs when the container starts
CMD ["npm", "start"]
 