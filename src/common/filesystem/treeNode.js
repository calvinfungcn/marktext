import { getUniqueId } from 'common/utils'

export const createDirectoryNode = ({ pathname, name, id }) => {
  return {
    id: id || getUniqueId(),
    pathname,
    name,
    isCollapsed: true,
    isDirectory: true,
    isFile: false,
    isMarkdown: false,
    folders: [],
    files: []
  }
}

export const createFileNode = ({ pathname, name, id, birthTime, isDirectory, isFile, isMarkdown }) => {
  return {
    id: id || getUniqueId(),
    birthTime,
    isDirectory,
    isFile,
    isMarkdown,
    name,
    pathname
  }
}
