window.teeny.rules = {
  keywords: /\b(new|if|else|do|while|switch|for|of|continue|break|return|typeof|function|var|const|let)(?=[^\w])/g,

  numbers: /\b(\d+)/g,

  strings: /(".*?"|'.*?'|\`(.|\n)*?\`)/g,
  comments: /(\/\/.*|\/\*(.|\n)*?\*\/)/g
}
